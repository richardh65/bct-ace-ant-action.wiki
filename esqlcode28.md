```SQL
 CREATE FUNCTION Other() RETURNS BOOLEAN
 BEGIN

 declare q0 NAMESPACE 'http://wsServer.myfirst.com/' ;
SET OutputRoot.SOAP.Context.Namespace.(SOAP.NamespaceDecl)xmlns:soap12 = q0 ;
 
 SET OutputRoot.SOAP.Context.Namespace.(SOAP.NamespaceDecl)xmlns:ns1 = 'http://a/b/c/myNamespace'; 
 
   SET OutputRoot = InputRoot ; /* copy entire message */

   DECLARE now CHARACTER;
   SET now = CAST(CURRENT_TIMESTAMP AS CHARACTER FORMAT 'yyyyMMdd-HHmmssSSS');

   SET OutputLocalEnvironment.Wildcard.WildcardMatch = now ;
   
   SET OutputLocalEnvironment.Destination.SOAP.Request.Operation = 'myOperation' ;
   
   declare q0 NAMESPACE 'http://wsServer.myfirst.com/' ;
   
   declare q1 NAMESPACE 'http://tod.ws.com/' ;
   
   
    CASE ws_num

        WHEN '1' THEN -- <Mensaje> <Evento> EVENT/WS </Evento> <wsn> 1 </wsn> </Mensaje>

            declare q0 NAMESPACE 'http://wsServer.myfirst.com/' ;
            SET OutputRoot.SOAP.Context.Namespace.(SOAP.NamespaceDecl)xmlns:q0 = 'http://wsServer.myfirst.com/' ; 
            SET OutputLocalEnvironment.Destination.SOAP.Request.Transport.HTTP.WebServiceURL = 'http://localhost:8080/wsServer_hello' ;
            SET OutputLocalEnvironment.Destination.SOAP.Request.Operation = 'getGreeting' ;
            set OutputRoot.SOAP.Body.q0:getGreeting.arg0 = 'sebas using 1st web service' ;
			
        WHEN '2' THEN -- <Mensaje> <Evento> EVENT/WS </Evento> <wsn> 2 </wsn> </Mensaje>

            declare q1 CHARACTER ;
            set q1 = 'http://tod.ws.com/' ; -- 1st param, namespace
            declare operacion CHARACTER ; 
            set operacion = 'say_TOD' ;     -- 2nd param, operation

            SET OutputRoot.SOAP.Context.Namespace.(SOAP.NamespaceDecl)xmlns:q1 = q1 ;
            SET OutputLocalEnvironment.Destination.SOAP.Request.Transport.HTTP.WebServiceURL = 'http://localhost:8181/TOD_server' ; -- 3rd param, url
            SET OutputLocalEnvironment.Destination.SOAP.Request.Operation = operacion ;

            CREATE LASTCHILD OF OutputRoot.SOAP.Body NAMESPACE q1 NAME operacion ; 
            set OutputRoot.SOAP.Body.*.arg0 =  'sebas using 2nd web service' ;
					
	end case;
	
	CALL CopyMessageHeaders();
		
		-- Add recipient information to the EmailOutputHeader
		SET OutputRoot.EmailOutputHeader.To  = '<recipient email address>';
		SET OutputRoot.EmailOutputHeader.Cc  = '<recipient email address>';
		SET OutputRoot.EmailOutputHeader.Bcc = '<recipient email address>';

		-- Add sender information to EmailOutputHeader
		SET OutputRoot.EmailOutputHeader.From       = '<sender email address>';
		SET OutputRoot.EmailOutputHeader."Reply-To" = '<reply email address>';

		-- Add subject to EmailOutputHeader
		SET OutputRoot.EmailOutputHeader.Subject = 'Replaced by ESQL compute node.';

		-- Add SMTP server information to the LocalEnvironment
		SET OutputLocalEnvironment.Destination.Email.SMTPServer ='<smtp.server:port>';

		-- Create a new message body, which will be sent as the main text of the email.
		SET OutputRoot.BLOB.BLOB = CAST( 'This is the new text for the body of the email.' AS BLOB CCSID 1208 ) ;  		

		RETURN TRUE;
		
   RETURN TRUE;
 END;
```

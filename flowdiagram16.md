# Flow details

Diagram_Project/TCPIP/TCPIPServer/TCPIPProvider.msgflow    

![Summary](flowdiagram16.svg)



## Notes
Sample program for use with IBM Integration Bus
? Copyright International Business Machines Corporation 2009, 2010
Licensed Materials - Property of IBM 				
All trace messages are written
to C:\temp\TCPIP_TRACE.txt. 				
TCPIP Server Output node only needs to specify 
the configurable service name that should be defined 
on the deployment target node using 'Connection details' 
property. The configurable service TCPIPTutorialServerCF
defines port 7778 (see configure_tcpip.bat in DataLibrary) 				
The HTTP input node is configured 
to process the XML messages on the 
URL http://localhost:&lt;HTTP server port&gt;/TestTcpip.
You can find the HTTP port using mqsireportproperties
command for your Integration server and  
HTTPConnector object. 				

---

## Statistics

Total input messages: 0   
Total CPU time: 0  
Total elapsed time: 0  
			
---

**Please note: this file was auto-generated**

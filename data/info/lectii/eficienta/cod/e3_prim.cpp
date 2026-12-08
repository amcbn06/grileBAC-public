#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");

int main()
{
    long long n;
    fin >> n;                           // 2 <= n <= 1000000000

    long long p1 = 0, p2 = 0, p3 = 0;
    bool prim = true;
    for (long long d = 2; d < n; d++)               // varianta 1: d < n
    {
        p1++;
        if (n % d == 0) { prim = false; break; }
    }
    for (long long d = 2; d <= n / 2; d++)          // varianta 2: d <= n/2
    {
        p2++;
        if (n % d == 0) break;
    }
    for (long long d = 2; d * d <= n; d++)          // varianta 3: d*d <= n
    {
        p3++;
        if (n % d == 0) break;
    }
    cout << "prim: " << (prim ? "DA" : "NU") << "\n";
    cout << "pasi: " << p1 << " " << p2 << " " << p3 << "\n";
    return 0;
}
